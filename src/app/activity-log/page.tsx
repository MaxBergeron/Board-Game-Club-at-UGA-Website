import LogList from "@/components/loglist";
import "./activity-log.css"
import NewEntry from "@/components/newentry";
import SearchBar from "@/components/searchbar";

export default function ActivityLog() {
  return (
    <main>
      <h1>Activity Logger</h1>
      <div className="searchAdd">
        <SearchBar/>
        <NewEntry/>
      </div>
      <LogList/>
    </main>
  );
}