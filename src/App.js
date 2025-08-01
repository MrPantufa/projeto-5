import React, { useState } from 'react';
import { useDispatch } from 'react-redux';
import { addContact, removeContact, updateContact } from './features/contacts/contactsSlice';
import ContactList from './components/ContactList';
import ContactForm from './components/ContactForm';
import Search from './components/Search';
import { Wrapper, Sidebar, Content } from './styles/Layout';

const App = () => {
  const dispatch = useDispatch();
  const [contactToEdit, setContactToEdit] = useState(null);
  const [query, setQuery] = useState('');

  const handleSubmit = (contact) => {
    if (contact.id) {
      dispatch(updateContact(contact));
    } else {
      contact.id = Date.now();
      dispatch(addContact(contact));
    }
    setContactToEdit(null);
  };

  const handleEdit = (contact) => setContactToEdit(contact);
  const handleRemove = (id) => {
    dispatch(removeContact(id));
    if (contactToEdit && contactToEdit.id === id) setContactToEdit(null);
  };

  return (
    <Wrapper>
      <Sidebar>
        <h2>Buscar</h2>
        <Search query={query} onChange={setQuery} />
        <h2>Cadastrar</h2>
        <ContactForm onSubmit={handleSubmit} contact={contactToEdit} buttonText={contactToEdit ? 'Atualizar' : 'Cadastrar'} />
        <div className="logo">iContact</div>
      </Sidebar>
      <Content>
        <ContactList onEdit={handleEdit} onRemove={handleRemove} query={query} />
      </Content>
    </Wrapper>
  );
};

export default App;
