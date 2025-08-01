import React from 'react';
import styled from 'styled-components';
import variables from '../styles/variables';

const Card = styled.div`
  background: #fff;
  padding: 1rem;
  display: flex;
  align-items: center;
  justify-content: space-between;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
  border-radius: 4px;

  /* mobile: empilha conteúdo e botões */
  @media (max-width: 768px) {
    flex-direction: column;
    align-items: stretch;
    gap: 1rem;
  }
`;

const Info = styled.div`
  display: flex;
  gap: 2rem;
  font-size: 0.9rem;

  /* mobile: lista vertical */
  @media (max-width: 768px) {
    flex-direction: column;
    gap: 0.25rem;
  }
`;

const Actions = styled.div`
  display: flex;
  gap: 0.5rem;

  @media (max-width: 768px) {
    justify-content: flex-end;
  }
`;

const Button = styled.button`
  padding: 0.5rem 1rem;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 0.9rem;
  color: #fff;
`;

const EditButton = styled(Button)`
  background: #009688;
`;

const DeleteButton = styled(Button)`
  background: #e53935;
`;

const ContactItem = ({ contact, onEdit, onRemove }) => (
  <Card className="contact-card">
    <Info>
      <span>{contact.name}</span>
      <span>{contact.email}</span>
      <span>{contact.phone}</span>
    </Info>
    <Actions>
      <EditButton onClick={() => onEdit(contact)}>Editar</EditButton>
      <DeleteButton onClick={() => onRemove(contact.id)}>Deletar</DeleteButton>
    </Actions>
  </Card>
);

export default ContactItem;
