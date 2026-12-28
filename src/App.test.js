import { render, screen } from '@testing-library/react';
import App from './App';

test('menu principal do vidasim aparece', () => {
  render(<App />);
  expect(screen.getAllByText(/Carregar Jogo/i)).toHaveLength(3);
  expect(screen.getByText(/Criador de Cidades/i)).toBeInTheDocument();
});
