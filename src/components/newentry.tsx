"use client"


import React, { useState, SubmitEvent, ChangeEvent, useEffect } from 'react';
import style from './newentry.module.css'
import { PlayLogType } from '../../models/playLogSchema';

type logType = {
    game: string,
    userId: string,
    playedAt: string,
    playedWith: string[],
    notes: string,
    score: string,

}

type newEntryProps = {
    gameNames: string[]
    currentData: PlayLogType | undefined
}


export default function NewEntry(props: newEntryProps) {
    let date:Date = new Date()
   
    let today = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}`
    let data: logType
   
    if (props.currentData != undefined) {
        let current = props.currentData
        data = {
            game: current.game,
            userId: current.userId,
            playedAt: current.playedAt,
            playedWith: current.playedWith,
            notes: current.notes == undefined ? "" : current.notes,
            score: current.score == undefined ? "" : current.score,
        }
    } else {
        {
            data = {
                game: '',
                userId: '',
                playedAt: today,
                playedWith: [''],
                notes: '',
                score: '',
            }
        }
    }

    const [formData, setFormData] = useState<logType>(data)

    async function postlog(data: PlayLogType) {

        let people = []
        let peopleString = data.playedWith

        if (peopleString != null) {
            let i = 0
            while (i < peopleString[0].length && i != -1) {
                let index = peopleString[0].indexOf(",", i)

                if (index != -1) {
                    people[people.length] = peopleString[0].substring(i, index).trim()
                } else if (i < peopleString[0].length) {
                    people[people.length] = peopleString[0].substring(i).trim()
                    break
                }
                else {
                    break
                }
                i = index + 1
            }
        }

        if (props.currentData == undefined) {
            await fetch("/api/play-logs",
                {
                    method: 'POST',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(
                        {
                            "game": `${data.game}`,
                            "userId": "testUser",
                            "playedAt": `${data.playedAt}`,
                            "playedWith": people,
                            "notes": `${data.notes}`,
                            "score": `${data.score}`,
                            "imageURL": `${data.imageURL}`
                        }
                    )
                })
        } else {
            await fetch(`/api/play-logs/${props.currentData._id}`,
                {
                    method: 'PUT',
                    headers: {
                        'Accept': 'application/json',
                        'Content-Type': 'application/json'
                    },
                    body: JSON.stringify(
                        {
                            "game": `${data.game}`,
                            "userId": "testUser",
                            "playedAt": `${data.playedAt}`,
                            "playedWith": people,
                            "notes": `${data.notes}`,
                            "score": `${data.score}`,
                            "imageURL": `${data.imageURL}`
                        }
                    )
                })
        }
    }


    const handleSubmit = (e: SubmitEvent) => {
        e.preventDefault()

        postlog(formData)
        console.log(formData.playedAt)
        setFormData(
            {
                game: '',
                userId: '',
                playedAt: today,
                playedWith: [''],
                notes: '',
                score: '',
            })

    }

    const handleChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement> | ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        if (name == "playedWith") {
            setFormData((prev) => ({
                ...prev,
                [name]: [value],
            }));

        } else {
            setFormData((prev) => ({
                ...prev,
                [name]: value,
            }));
        }
    };
    let gameChoice

    async function getGames() {
        let gameList = props.gameNames.toSorted()

        gameChoice = (
            <select
                id="game"
                name="game"
                required
                value={formData.game}
                onChange={handleChange}
            >
                <option>Select Game</option>
                {
                    gameList.map((game: string, index: number) =>
                        (<option value={game} key={index}>{game}</option>))
                }
            </select>
        )
    }
    void getGames()

    useEffect(() => {
        void getGames()
    }, [props.gameNames])

    return (
        <div>
            <p><i>Refresh page after submitting.</i></p>
            <form onSubmit={handleSubmit} className={style.newItem} action="submit">
                <div>
                    <label htmlFor="game">Select Game: </label>
                    {gameChoice}
                </div>
                <div>
                    <label htmlFor="playedWith">Who did you play with (comma separated): </label>
                    <input
                        type="text"
                        id="playedWith"
                        name="playedWith"
                        required
                        value={formData.playedWith}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label htmlFor="playedAt">When did you play: </label>
                    <input
                        type="date"
                        id="playedAt"
                        name="playedAt"
                        value={formData.playedAt}
                        onChange={handleChange}
                        
                    />
                </div>
                <div>
                    <label htmlFor="score">What were the scores: </label>
                    <input
                        type="text"
                        id="score"
                        name="score"
                        value={formData.score}
                        onChange={handleChange}
                    />
                </div>
                <div>
                    <label htmlFor="note">Notes: </label>
                    <textarea
                        id="note"
                        name="notes"
                        value={formData.notes}
                        onChange={handleChange}
                    />
                </div>
                <button type="submit">Submit</button>
            </form>
        </div>
    )

}