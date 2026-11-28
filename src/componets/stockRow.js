import React, { Component } from 'react';

export default class Stockrow extends Component {
    //props = {
    //    style: {},
    //    name: "NOTHING",
    //    amount: 0,
    //    price: 0,
    //    onChange: function (event) { }
    //};

    currencyFormat(num) {
        return num.toFixed().replace(/(\d)(?=(\d{3})+(?!\d))/g, '$1,')
    }

    render() {
        // console.log("I am re-rendering the Stockrow item '" + this.props.name + "' now!", this.props)
        return (
            <tr className="player-stock-row" style={this.props.style} align='center' valign='center'>
                <td><span className="m-1">{this.props.name}</span></td>
                <td><span className="m-1">${this.props.price}</span></td>
                <td><input
                    className="stock-owned-input"
                    inputMode="numeric"
                    min="0"
                    pattern="[0-9]*"
                    style={{ width: "100%" }}
                    type="number"
                    placeholder={this.props.amount}
                    onChange={(event) => {
                        // Clamp negative entries before updating the player's holdings.
                        if (Number(event.target.value) < 0) {
                            event.target.value = '0';
                        }

                        this.props.onChange(event);
                    }}
                    onBlur={(event) => event.target.value = null}
                />
                </td>
                <td><span className="m-1">${this.currencyFormat(this.props.amount * this.props.price)}</span></td>
                <td className="m-1" align='center'>
                    <button
                        disable={this.props.buttonToggle.toString()}
                        onClick={() => this.props.onClick()}
                        className="m-1"
                        style={(this.props.buttonToggle ? { backgroundColor: 'grey', color: 'black' } : { backgroundColor: 'green', color: 'white' })}
                    >
                        <b>Div</b>
                    </button>
                </td>
                <td><span>{this.props.posibleDiv}</span></td>
            </tr>
        )
    }
}