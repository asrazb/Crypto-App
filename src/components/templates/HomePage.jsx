import React, { useState } from 'react';
import { useEffect } from 'react';
import TableCoin from '../modules/TableCoin';
import { getCoinList } from '../../services/cryptoApi';
import Pagination from '../modules/Pagination';
import Search from '../modules/Search';
import Chart from '../modules/Chart';


function HomePage() {

    const [page, setPage] = useState(1);
    const [currency, setCurrency] = useState("usd");
    const [coins, setCoins] = useState([]);
    const [isLoading, setIsLoading] = useState(true);
    const [chart, setChart] = useState(null);

    useEffect(() => {

        // fetch(getCoinList())
        //     .then(res => res.json())
        //     .then(json => setCoins(json))

        setIsLoading(true);
        const getDate = async () => {
            try {
                const res = await fetch(getCoinList(page, currency));
                const json = await res.json();
                setCoins(json);
                setIsLoading(false);
            }
            catch {
                alert(error.message);
            }

        }

        getDate();
    }, [page, currency]);

    return (
        <div>
            <Search currency={currency} setCurrency={setCurrency} />
            <TableCoin coins={coins} isLoading={isLoading} currency={currency} setChart={setChart} />
            <Pagination page={page} setPage={setPage} />
            {!!chart && <Chart chart={chart} setChart={setChart}/>}
        </div>
    )
}

export default HomePage