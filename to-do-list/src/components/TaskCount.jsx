


export default function TaskCount({ totalCount, pendingCount, completeCount }) {
  return (
    <>
      <p>{totalCount} total</p>
      <p>{pendingCount} pending</p>
      <p>{completeCount} completed</p>
    </>
  )
}