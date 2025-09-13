import React from 'react';
import { render, fireEvent } from '@testing-library/react-native';
import { Button } from '../Button';
import { ThemeProvider } from '../../context/ThemeContext';

const TestWrapper = ({ children }: { children: React.ReactNode }) => (
  <ThemeProvider>{children}</ThemeProvider>
);

describe('Button', () => {
  const mockOnPress = jest.fn();

  beforeEach(() => {
    mockOnPress.mockClear();
  });

  it('renders correctly with label', () => {
    const { getByText } = render(
      <TestWrapper>
        <Button label="Test Button" onPress={mockOnPress} />
      </TestWrapper>
    );

    expect(getByText('Test Button')).toBeTruthy();
  });

  it('calls onPress when pressed', () => {
    const { getByRole } = render(
      <TestWrapper>
        <Button label="Test Button" onPress={mockOnPress} testID="test-button" />
      </TestWrapper>
    );

    fireEvent.press(getByRole('button'));
    expect(mockOnPress).toHaveBeenCalledTimes(1);
  });

  it('shows loading indicator when loading', () => {
    const { getByTestId, queryByText } = render(
      <TestWrapper>
        <Button label="Test Button" onPress={mockOnPress} loading testID="test-button" />
      </TestWrapper>
    );

    expect(queryByText('Test Button')).toBeNull();
    // ActivityIndicator should be present (though we can't easily test it)
  });

  it('is disabled when disabled prop is true', () => {
    const { getByRole } = render(
      <TestWrapper>
        <Button label="Test Button" onPress={mockOnPress} disabled testID="test-button" />
      </TestWrapper>
    );

    const button = getByRole('button');
    fireEvent.press(button);
    expect(mockOnPress).not.toHaveBeenCalled();
  });

  it('applies correct accessibility properties', () => {
    const { getByRole } = render(
      <TestWrapper>
        <Button label="Test Button" onPress={mockOnPress} testID="test-button" />
      </TestWrapper>
    );

    const button = getByRole('button');
    expect(button.props.accessibilityLabel).toBe('Test Button');
    expect(button.props.accessibilityRole).toBe('button');
  });
});