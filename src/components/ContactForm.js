import React, { useState, useEffect } from 'react';
import styled from 'styled-components';
import variables from '../styles/variables';

const Form = styled.form`
  display: flex;
  flex-direction: column;
  gap: 0.5rem;
`;

const Input = styled.input`
  padding: 0.5rem;
  border: 1px solid ${variables.border};
  border-radius: 4px;
`;

const Button = styled.button`
  padding: 0.75rem;
  border: none;
  border-radius: 4px;
  background-color: ${variables.green};
  color: #fff;
  cursor: pointer;
  font-weight: bold;
`;

const ContactForm = ({ onSubmit, contact, buttonText }) => {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');

  useEffect(() => {
    if (contact) {
      setName(contact.name);
      setEmail(contact.email);
      setPhone(contact.phone);
    } else {
      setName('');
      setEmail('');
      setPhone('');
    }
  }, [contact]);

  const handleSubmit = e => {
    e.preventDefault();
    onSubmit({ id: contact?.id, name, email, phone });
    setName(''); setEmail(''); setPhone('');
  };

  return (
    <Form onSubmit={handleSubmit}>
      <Input type="text" placeholder="Nome completo" required value={name} onChange={e => setName(e.target.value)} />
      <Input type="email" placeholder="Email" required value={email} onChange={e => setEmail(e.target.value)} />
      <Input type="tel" placeholder="Telefone" required value={phone} onChange={e => setPhone(e.target.value)} />
      <Button type="submit">{buttonText}</Button>
    </Form>
  );
};

export default ContactForm;
