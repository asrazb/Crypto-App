import React, { useEffect, useState } from 'react'
import { searchCoin } from "../../services/cryptoApi"
import {RotatingLines} from "react-loader-spinner";

import Styles from './Search.module.css'

function Search({ currency, setCurrency }) {

    const [text, setText] = useState("");
    const [coins, setCoins] = useState([]);
    const [isLoading, setIsLoading] = useState(false);

    const changeHandler = (event) => {
        setCurrency(event.target.value);
    }

    useEffect(() => {
        const controller = new AbortController();

        setCoins([]);
        if (!text) {
            setIsLoading(false);
            return;
        };

        const getSearchData = async () => {
            try {
                const res = await fetch(searchCoin(text), { signal: controller.signal });
                const json = await res.json();
                if (json.coins) setCoins(json.coins);
                else alert(json.status.error_message);
                setIsLoading(false);
            }
            catch (error) {
                if (error.name !== "AbortError") {
                    alert(error.message);
                }
            }
        };

        setIsLoading(true);

        getSearchData();
    }, [text]);

    return (
        <div className={Styles.searchBox}>
            <input type='text' placeholder='Search' value={text} onChange={e => setText(e.target.value)} />
            <select onChange={changeHandler}>
                <option value="usd">USD</option>
                <option value="eur">EUR</option>
                <option value="jpy">JPY</option>
            </select>
            {(!!coins.length || isLoading ) &&
             (<div className={Styles.searchResult}>
                {isLoading ? (<RotatingLines width='50px' height='50px' strokeWidth='2' strokeColor="#3874ff" />) : (<ul>
                    {coins.map((coin) => <li key={coin.id}>
                        <img src={coin.thumb} alt={coin.name} />
                        <p>{coin.name}</p>
                    </li>)}
                </ul>)}
            </div>)
            }

        </div>
    )
}

export default Search