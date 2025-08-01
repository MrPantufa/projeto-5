import React from 'react';
import { useSelector } from 'react-redux';
import ContactItem from './ContactItem';
import styled from 'styled-components';

const List = styled.div`
  display: flex;
  flex-direction: column;
  gap: 1rem;
`;

const ContactList = ({ onEdit, onRemove, query }) => {
  const contacts = useSelector(state => state.contacts.list)
    .filter(c => c.name.toLowerCase().includes(query.toLowerCase()));
  return (
    <List>
      {contacts.map(contact => (
        <ContactItem
          key={contact.id}
          contact={contact}
          onEdit={onEdit}
          onRemove={onRemove}
        />
      ))}
    </List>
  );
};

export default ContactList;
