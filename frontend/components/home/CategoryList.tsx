// "use client";
// import { Card, CardContent } from "../ui/card";
// import Link from "next/link";
// import { useQuery } from "@apollo/client/react";
// import { GET_CATEGORIES } from "@/graphql/queries/category";

// const CategoryList = () => {
//   const { data, loading, error } = useQuery(GET_CATEGORIES);
//   if (loading) {
//     return <p>...still loading</p>;
//   }
//   if (error) {
//     return <p>{error.message}</p>;
//   }
//   return (
//     <>
//       <h1>Categories</h1>
//       {data?.categories.map((item) => (
//         <Link href={`/categories/${item.slug}`}>
//           <h3>{item.name}</h3>
//           <p>{item.description}</p>
//         </Link>
//       ))}
//     </>
//   );
// };
// export default CategoryList;
