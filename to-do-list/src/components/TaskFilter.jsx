

export default function Filter ( { filter , setFilter }) {
    return (
        <>
        <button type = "button" onClick = {() => setFilter('pending')}>
         Pending</button>
        <button type = "button" onClick = {() => setFilter('all')}>
         All</button>
        <button type = "button" onClick = {() => setFilter('completed')}>
         Completed</button>
         
        </>
    
    )
}