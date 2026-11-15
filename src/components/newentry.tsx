"use client"


import React, { createContext, useContext, useState, FormEvent, ChangeEvent } from 'react';
import style from './newentry.module.css'
import { useSearchParams } from 'next/navigation';
import { PlayLogType } from '../../models/playLogSchema';
import { PlatformPath } from 'path';



type logType = {
    game: string,
    userId: string,
    playedAt: string,
    playedWith: string[],
    notes: string,
    score: string,
    imageURL: string
    log: string
}

type newEntryProps = {
    gameNames: string[]
}

export default function NewEntry (props: newEntryProps) {
    
    const [formData, setFormData] = useState<logType>(
    {
        game: '',
        userId: '',
        playedAt: 'MM-DD-YYYY HH:MM AM',
        playedWith: [''],
        notes: '',
        score: '',
        imageURL: '',
        log: ''
    })

    async function postlog(data: PlayLogType) {
        
        let people = []
        let peopleString = data.playedWith
       
        if (peopleString != null){
            let i = 0
            while(i < peopleString[0].length && i != -1){
                let index = peopleString[0].indexOf(",",i)
            
                if(index != -1){
                    people[people.length] = peopleString[0].substring(i, index).trim()
                } else if(i < peopleString[0].length){
                    people[people.length] = peopleString[0].substring(i).trim()
                    break
                }
                else {
                    break
                }
                i = index + 1
            }
        }
    

        await fetch("/api/play-logs", 
            {
                method: 'POST',
                headers: {
                    'Accept':'application/json',
                    'Content-Type':'application/json'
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
                    })

            }
        )
    }
   

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()

         postlog(formData)
         
        setFormData(
        {
            game: '',
            userId: '',
            playedAt: 'MM-DD-YYYY HH:MM AM',
            playedWith: [''],
            notes: '',
            score: '',
            imageURL: '',
            log: ''
        })
    
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement> | ChangeEvent<HTMLSelectElement>) => {
        const { name, value } = e.target;
        if(name == "playedWith"){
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

    let gameChoice = (
        <select
            id="game"
            name="game"
            required
            value={formData.game}
            onChange={handleChange}
        >
        <option>Select Game</option>
        {
            
            props.gameNames.map((game: string, index: number) => 
            (<option value={game} key={index}>{game}</option>))
        }
        </select>
    )

    return(
    <div >
        <form onSubmit={handleSubmit} className={style.newItem} action="submit">
            <div>
                <label htmlFor="game">Select Game: </label>
                {gameChoice}
            </div>

            <div>
                <label htmlFor="playedWith">Who did you play with: </label>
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
                    type="text"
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
                <label htmlFor="imageURL">URL to thumbnail image:  </label>
                <input
                    type="text"
                    id="imageURL"
                    name="imageURL"
                    value={formData.imageURL}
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

            <button type="submit">Add New</button>
           
        </form>
    </div>
    )

}