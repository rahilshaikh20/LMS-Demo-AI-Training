import Input from '../ui/Input'
import Button from '../ui/Button'

export default function ActivitySearch({ activityId, onChange, onSubmit, loading }) {
  return (
    <form onSubmit={onSubmit} className="mb-6">
      <Input
        label="Find activity"
        name="activityId"
        type="number"
        min="1"
        value={activityId}
        onChange={onChange}
        placeholder="Enter activity ID"
        required
        autoComplete="off"
      />
      <Button type="submit" disabled={loading}>
        {loading ? 'Searching...' : 'Submit'}
      </Button>
    </form>
  )
}
