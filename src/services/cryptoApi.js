const BASE_URL = "https://api.coingecko.com/api/v3";
const API_KEY = "CG-bJWtd4DmwaQKjyPAqwFNiaqp";

const getCoinList = (page, currency) => {
    return `${BASE_URL}/coins/markets?vs_currency=${currency}&x_cg_demo_api_key=${API_KEY}&page=${page}&per_page=20&order=market_cap_desc`
};

const searchCoin = (query) => {
    return `${BASE_URL}/search?query=${query}&x_cg_demo_api_key=${API_KEY}`
};

const marketChart = (coin) => {
    return `${BASE_URL}/coins/${coin}/market_chart/?vs_currency=usd&days=7`
};

export { getCoinList, searchCoin, marketChart };