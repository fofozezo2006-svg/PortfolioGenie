import { Dropdown } from 'react-bootstrap'

export default function DeleteAction({ onSelect }) {
  return (
    <Dropdown.Item as="button" className="genie-menu__danger" onClick={onSelect}>
      Delete
    </Dropdown.Item>
  )
}
