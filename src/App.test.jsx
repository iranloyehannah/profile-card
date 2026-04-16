import { act, fireEvent, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import App from './App';

describe('Profile card', () => {
  beforeEach(() => {
    vi.useFakeTimers();
    vi.setSystemTime(new Date('2026-04-16T10:00:00.000Z'));
  });

  afterEach(() => {
    vi.useRealTimers();
  });

  it('renders the required Stage 1B profile content hooks', () => {
    render(<App />);

    expect(screen.getByTestId('test-profile-card')).toBeInTheDocument();
    expect(screen.getByTestId('test-user-name')).toHaveTextContent('Hannah Iranloye');
    expect(screen.getByTestId('test-user-bio')).toBeInTheDocument();
    expect(screen.getByTestId('test-user-time')).toHaveTextContent(`${Date.now()}`);
    expect(screen.getByTestId('test-user-avatar')).toHaveAttribute('alt', 'Portrait of Hannah Iranloye');
    expect(screen.getByTestId('test-user-social-links')).toBeInTheDocument();
    expect(screen.getByTestId('test-user-hobbies')).toBeInTheDocument();
    expect(screen.getByTestId('test-user-dislikes')).toBeInTheDocument();
    expect(screen.getByTestId('test-avatar-url-input')).toBeInTheDocument();
    expect(screen.getByTestId('test-avatar-upload-input')).toBeInTheDocument();
  });

  it('updates the epoch time in milliseconds on the interval', () => {
    render(<App />);

    const time = screen.getByTestId('test-user-time');
    expect(time).toHaveTextContent('1776333600000');

    act(() => {
      vi.advanceTimersByTime(1000);
    });

    expect(time).toHaveTextContent('1776333601000');
  });

  it('renders keyboard-focusable social links that open safely in a new tab', () => {
    render(<App />);

    const github = screen.getByTestId('test-user-social-github');
    const linkedin = screen.getByTestId('test-user-social-linkedin');
    const xLink = screen.getByTestId('test-user-social-x');
    const socialLinks = screen.getByTestId('test-user-social-links');

    expect(socialLinks).toContainElement(github);
    expect(github).toHaveAttribute('target', '_blank');
    expect(github).toHaveAttribute('rel', 'noopener noreferrer');
    expect(linkedin).toHaveAttribute('target', '_blank');
    expect(xLink).toHaveAttribute('rel', 'noopener noreferrer');
    expect(github).toHaveClass('focus:ring-4');
    github.focus();
    expect(github).toHaveFocus();
  });

  it('allows the avatar image to be updated from a provided URL', () => {
    render(<App />);

    const avatar = screen.getByTestId('test-user-avatar');
    const input = screen.getByTestId('test-avatar-url-input');

    fireEvent.change(input, {
      target: { value: 'https://example.com/profile-card-avatar.jpg' },
    });

    expect(avatar).toHaveAttribute('src', 'https://example.com/profile-card-avatar.jpg');
    expect(screen.getByTestId('test-avatar-source-status')).toHaveTextContent(
      'Using a custom profile image URL.',
    );
  });

  it('uses the semantic structure and accessible names expected by the brief', () => {
    const { container } = render(<App />);

    expect(container.querySelector('article[data-testid="test-profile-card"]')).toBeInTheDocument();
    expect(container.querySelector('figure[data-testid="test-avatar-figure"]')).toBeInTheDocument();
    expect(container.querySelector('nav[data-testid="test-user-social-links"]')).toBeInTheDocument();
    expect(container.querySelector('section[data-testid="test-hobbies-section"]')).toBeInTheDocument();
    expect(container.querySelector('section[data-testid="test-dislikes-section"]')).toBeInTheDocument();
    expect(screen.getByLabelText('Avatar URL')).toBe(screen.getByTestId('test-avatar-url-input'));
    expect(screen.getByLabelText('Upload image')).toBe(
      screen.getByTestId('test-avatar-upload-input'),
    );
    expect(screen.getByRole('img', { name: 'Portrait of Hannah Iranloye' })).toBe(
      screen.getByTestId('test-user-avatar'),
    );
  });
});
