import styled from 'styled-components';
import variables from './variables';

export const Wrapper = styled.div`
  display: flex;
  height: 100vh;

  @media (max-width: 768px) {
    flex-direction: column;
  }
`;

export const Sidebar = styled.div`
  width: 280px;
  background: #555;
  color: #fff;
  padding: 1.5rem;
  display: flex;
  flex-direction: column;

  h2 {
    margin-bottom: 0.5rem;
    font-size: 1.1rem;
  }

  .logo {
    margin-top: auto;
    font-weight: bold;
    color: ${'{'}variables.green{'}'};
    font-size: 1.2rem;
    text-align: center;
  }

  @media (max-width: 768px) {
    width: 100%;
  }
`;

export const Content = styled.div`
  flex: 1;
  background: #ccc;
  padding: 2rem;
  overflow-y: auto;

  @media (max-width: 768px) {
    padding: 1rem;
  }

  /* força os cards não fugirem da tela */
  .contact-card {
    max-width: 100%;
  }
`;
