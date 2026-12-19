import axios from "axios";
import { GraphQLError } from "graphql";

export const createClient = (url: string, timeout: number) => {
  const client = axios.create({
    baseURL: url,
    timeout,
  });

  //When response comes from our two services ----
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      //Handle centralized axios errors - (timeout, service unavailable(conn refused/network err/server not running) and errors coming from the services(400, 404, 500) )
      if (axios.isAxiosError(error)) {
        console.error("Downstream service error", {
          service: url,
          code: error.code,
          status: error.response?.status,
        });

        //Timeout Error
        if (error.code === "ECONNABORTED" || error.code === "ETIMEDOUT") {
          throw new GraphQLError("Service request timed out", {
            extensions: {
              code: "SERVICE_TIMEOUT",
            },
          });
        }

        //All other errors when req is not able to reach the services - Service Unavailable
        if (error.request && !error.response) {
          throw new GraphQLError("Service is unavailable", {
            extensions: {
              code: "SERVICE_UNAVAILABLE",
            },
          });
        }
        //If response is there, means errors coming from the services - 400, 404, 500
        if (error.response) {
          const message = error.response.data?.message;
          const hasValidMessage =
            typeof message === "string" && message.trim().length > 0;
          if (error.response.status === 400) {
            throw new GraphQLError(
              hasValidMessage ? message : "Bad user input",
              {
                extensions: {
                  code: "BAD_USER_INPUT",
                },
              },
            );
          } else if (error.response.status === 404) {
            throw new GraphQLError(hasValidMessage ? message : "Not Found", {
              extensions: {
                code: "NOT_FOUND",
              },
            });
          }
        }
      } else {
        console.error("Unexpected gateway error", {
          name: error instanceof Error ? error.name : "Unknown Error",
        });
      }
      throw new GraphQLError("Internal Server Error", {
        extensions: {
          code: "INTERNAL_SERVER_ERROR",
        },
      });
    },
  );
  return client;
};
