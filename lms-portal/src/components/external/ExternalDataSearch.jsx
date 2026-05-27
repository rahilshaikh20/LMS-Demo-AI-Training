import Input from '../ui/Input'

const SEARCH_PLACEHOLDER = 'User should be able to search by Name, Email or Phonenumber.'

export default function ExternalDataSearch({ value, onChange, resultCount, totalCount }) {
  return (
    <div className="mb-4">
      <Input
        label="Search"
        name="search"
        value={value}
        onChange={onChange}
        placeholder={SEARCH_PLACEHOLDER}
        autoComplete="off"
      />
      {value.trim() && (
        <p className="label-upper text-zinc-500">
          Showing {resultCount} of {totalCount} users
        </p>
      )}
    </div>
  )
}
