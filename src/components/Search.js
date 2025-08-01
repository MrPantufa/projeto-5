import React from 'react';
import styled from 'styled-components';
import variables from '../styles/variables';

const Input = styled.input`
  width: 100%;
  padding: 0.5rem;
  margin-bottom: 1.5rem;
  border: 1px solid ${variables.border};
  border-radius: 4px;
`;

const Search = ({ query, onChange }) => (
  <Input
    type="text"
    placeholder="Quem busca?"
    value={query}
    onChange={e => onChange(e.target.value)}
  />
);

export default Search;
