"use client"


import React, { createContext, useContext, useState, FormEvent, ChangeEvent } from 'react';
import style from './newentry.module.css'
import { useSearchParams } from 'next/navigation';

 type entryData = {
        name: string,
        players: string,
        scores: string | undefined,
        time: string | undefined,
        note: string | undefined
    }




export default function NewEntry () {
    
    const [formData, setFormData] = useState<entryData>(
        {
            name: '',
            players: '',
            scores: '',
            time: '',
            note: ''
        })

   

    const handleSubmit = (e: FormEvent) => {
        e.preventDefault()

         //add new list item
         
        setFormData({name: '',
            players: '',
            scores: '',
            time: '',
            note: ''})
    
    }

    const handleChange = (e: ChangeEvent<HTMLInputElement> | ChangeEvent<HTMLTextAreaElement>) => {
        const { name, value } = e.target;
        setFormData((prev) => ({
        ...prev,
        [name]: value,
         }));
    };


   


    return(
    <div >
        <form onSubmit={handleSubmit} className={style.newItem} action="submit">
            <div>
                <label htmlFor="name">Select Game: </label>
                <input
                    type="text"
                    id="name"
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label htmlFor="players">Who did you play with: </label>
                <input
                    type="text"
                    id="players"
                    name="players"
                    required
                    value={formData.players}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label htmlFor="time">When did you play: </label>
                <input
                    type="time"
                    id="time"
                    name="time"
                    value={formData.time}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label htmlFor="scores">What were the scores: </label>
                <input
                    type="text"
                    id="scores"
                    name="scores"
                    value={formData.scores}
                    onChange={handleChange}
                />
            </div>

            <div>
                <label htmlFor="note">Notes: </label>
                <textarea
                    id="note"
                    name="note"
                    value={formData.note}
                    onChange={handleChange}
                />
            </div>

            <button type="submit">Add New</button>
           
        </form>
    </div>
    )

}