import axios from 'axios';

const providerClient = axios.create({
    baseURL: process.env.PROVIDER_SERVICE_URL || 'http://localhost:4001',
    timeout: 5000 //Tells axios to wait for 5 seconds before timing out and rejecting it with an error.
});

export default providerClient;
