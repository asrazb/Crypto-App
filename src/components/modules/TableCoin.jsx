import React from 'react'
import chartUp from "../../assets/chart-up.svg"
import chartDown from "../../assets/chart-down.svg"
import { RotatingLines } from "react-loader-spinner";

import Styles from './TableCoin.module.css';
import { marketChart } from '../../services/cryptoApi';

function TableCoin({ coins, isLoading, currency, setChart }) {
    return (
        <div className={Styles.container}>
            {isLoading ?
                <RotatingLines strokeWidth='2' strokeColor="#3874ff" /> :
                <table className={Styles.table}>
                    <thead>
                        <tr>
                            <th>Coin</th>
                            <th>Name</th>
                            <th>Price</th>
                            <th>24h</th>
                            <th>Total Volume</th>
                            <th></th>
                        </tr>
                    </thead>
                    <tbody>
                        {coins.map((coin) =>
                            <TableRow coin={coin} currency={currency} setChart={setChart} key={coin.id} />
                        )}
                    </tbody>
                </table>
            }

        </div>
    )
}

export default TableCoin


const TableRow = ({ coin, currency, setChart }) => {
    const { id, name, image, symbol, current_price, price_change_percentage_24h: price_change, total_volume } = coin;

    const showHandler = async () => {
        try {
            const res = await fetch(marketChart(id));
            const json = await res.json();
            setChart({...json, coin})
        }
        catch {
            setChart(null);
        }
    }

    return (
        <tr>
            <td>
                <div onClick={showHandler} className={Styles.symbol}>
                    <img src={image} alt={name} />
                    <span>{symbol.toUpperCase()}</span>
                </div>
            </td>
            <td>{name}</td>
            <td>{currency === "usd" ? "$" : ""}{current_price.toLocaleString()}</td>
            <td className={price_change > 0 ? Styles.success : Styles.error}>{price_change.toFixed(2)}%</td>
            <td>{total_volume.toLocaleString()}</td>
            <td>
                <img src={price_change > 0 ? chartUp : chartDown} />
            </td>
        </tr>
    )
}