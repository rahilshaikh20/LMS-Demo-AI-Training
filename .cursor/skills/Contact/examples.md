# Contact Page Examples

## Form state (ContactUs.mdc fields)

```javascript
const initialForm = {
  name: '',
  designation: '',
  location: '',
  subject: '',
  message: '',
  email: '',
  phone: '',
}
```

## Client validation

```javascript
import { validateContactForm } from '../utils/contactValidation'

const errors = validateContactForm(form)
if (errors.length) {
  setError(errors.join(' '))
  return
}
```

## Email & phone business checks

```javascript
// validateEmail — requires user@domain.tld
// validatePhone — 10–15 digits; allows + ( ) - spaces
export function validatePhone(phone) {
  const digits = phone.replace(/\D/g, '')
  if (digits.length < 10 || digits.length > 15) {
    return 'Enter a valid phone number (10–15 digits).'
  }
}
```

## contactApi.submit → MySQL API

```javascript
export const contactApi = {
  async submit(payload) {
    const response = await fetch('/api/contact', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    const body = await response.json()
    if (!response.ok) throw new Error(body.message)
    return { data: body.data }  // { id, status, message }
  },
}
```

## Express insert (server/index.js)

```javascript
const [result] = await pool.query(
  `INSERT INTO Contact (Name, Designation, Location, Subject, Message, Email, Phone)
   VALUES (?, ?, ?, ?, ?, ?, ?)`,
  [name, designation, location, subject, message, email, phone]
)
res.status(201).json({ data: { id: result.insertId, status: 'received' } })
```

## phpMyAdmin setup

1. Open http://localhost/phpmyadmin/index.php
2. Import or run `server/sql/schema.sql`
3. Confirm `lms_portal` database → **Contact** table with **Id** primary key
4. Copy `.env.example` to `.env` with your MySQL credentials
5. Run `npm run dev:server` then `npm run dev`

## Contact form JSX (field grid)

```jsx
<Row>
  <Col sm={6}><Input label="Name" name="name" ... /></Col>
  <Col sm={6}><Input label="Designation" name="designation" ... /></Col>
</Row>
<Input label="Location" name="location" ... />
<Row>
  <Col sm={6}><Input label="Email" name="email" type="email" ... /></Col>
  <Col sm={6}><Input label="Phone" name="phone" type="tel" ... /></Col>
</Row>
<Input label="Subject" name="subject" ... />
<Input label="Message" name="message" type="textarea" ... />
```

## Success with MySQL Id

```jsx
<p className="font-body text-sm text-zinc-400">
  Your inquiry has been saved (Reference ID: {ticketId}).
</p>
```

## Manual verification

```
1. phpMyAdmin → lms_portal → Contact table exists
2. npm run dev:server + npm run dev
3. /contact → fill all fields → Submit
4. phpMyAdmin → Contact → new row with auto Id
5. Invalid email → validation error before submit
6. Map shows AWFIS Thane address
```
