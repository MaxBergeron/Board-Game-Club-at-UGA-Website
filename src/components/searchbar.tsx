"use client"
import style from "./searchbar.module.css"
export default function SearchBar(){
    return(
        <div className={style.searchBar}>
            <form>
                <input name="searchText" />
                <button type="submit">Search</button>
            </form>
        </div>
    )
}