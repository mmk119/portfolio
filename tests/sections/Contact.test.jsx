import { beforeEach, describe, expect, it, vi } from 'vitest';
import { act, fireEvent, render, screen } from '@testing-library/react';
import Contact from '../../src/components/sections/Contact';
import { personalInfo } from '../../src/data/portfolioData';

const reply = (body, status = 200) => Promise.resolve(new Response(JSON.stringify(body), { status }));
const field = label => screen.getByLabelText(label);
const send = () => fireEvent.click(screen.getByRole('button', { name: /Send message|Sending/ }));

function fillIn() {
  fireEvent.change(field('Your name'), { target: { value: 'Rana' } });
  fireEvent.change(field('Email address'), { target: { value: 'rana@example.com' } });
  fireEvent.change(field('Message'), { target: { value: 'Hello there' } });
}

describe('Contact', () => {
  beforeEach(() => {
    render(<Contact />);
  });

  it('links to GitHub, LinkedIn and email', () => {
    const links = screen.getAllByRole('link').map(a => a.getAttribute('href'));
    expect(links).toEqual([personalInfo.github, personalInfo.linkedin, `mailto:${personalInfo.email}`]);
  });

  it('does not send an empty form or a wrong email address', () => {
    send();
    fillIn();
    fireEvent.change(field('Email address'), { target: { value: 'not an email' } });
    send();
    expect(fetch).not.toHaveBeenCalled();
  });

  it('sends the message to Web3Forms and says it was sent', async () => {
    fetch.mockImplementation(() => reply({ success: true }));
    fillIn();
    send();
    const done = await screen.findByRole('status');
    expect(done.textContent).toContain('Message sent');
    expect(done.textContent).toContain('rana@example.com');

    const [url, options] = fetch.mock.calls[0];
    expect(url).toBe('https://api.web3forms.com/submit');
    expect(options.method).toBe('POST');
    expect(Object.fromEntries(options.body)).toEqual({
      access_key: personalInfo.contactFormKey,
      name: 'Rana',
      email: 'rana@example.com',
      message: 'Hello there',
      subject: 'Portfolio contact from Rana',
      from_name: 'Portfolio contact form',
    });
  });

  it('gives an empty form for another message', async () => {
    fetch.mockImplementation(() => reply({ success: true }));
    fillIn();
    send();
    fireEvent.click(await screen.findByRole('button', { name: 'Send another message' }));
    ['Your name', 'Email address', 'Message'].forEach(label => expect(field(label).value).toBe(''));
  });

  it('sends once when the button is clicked twice', async () => {
    let answer;
    fetch.mockImplementation(() => new Promise(resolve => { answer = resolve; }));
    fillIn();
    send();
    expect(screen.getByRole('button', { name: 'Sending...' }).getAttribute('aria-disabled')).toBe('true');
    send();
    expect(fetch).toHaveBeenCalledTimes(1);
    await act(async () => answer(await reply({ success: true })));
    screen.getByRole('status');
  });

  it.each([
    ['the network is down', () => Promise.reject(new TypeError('Failed to fetch'))],
    ['Web3Forms refuses the message', () => reply({ success: false }, 400)],
    ['it answers 200 but without success', () => reply({ success: false })],
    ['the answer is not JSON', () => Promise.resolve(new Response('<html>', { status: 502 }))],
  ])('shows my email and keeps the text when %s', async (_, answer) => {
    fetch.mockImplementation(answer);
    fillIn();
    send();
    const alert = await screen.findByRole('alert');
    expect(alert.textContent).toContain("Your message didn't go through.");
    expect(alert.textContent).toContain(personalInfo.email);
    expect(field('Message').value).toBe('Hello there');
  });

  it('can be sent again after a failure', async () => {
    fillIn();
    send();
    await screen.findByRole('alert');
    fetch.mockImplementation(() => reply({ success: true }));
    send();
    await screen.findByRole('status');
    expect(screen.queryByRole('alert')).toBeNull();
  });

  it('copies my email after a failure', async () => {
    const writeText = vi.fn(() => Promise.resolve());
    vi.stubGlobal('navigator', { clipboard: { writeText } });
    fillIn();
    send();
    fireEvent.click(await screen.findByRole('button', { name: 'Copy email' }));
    await screen.findByRole('button', { name: 'Copied' });
    expect(writeText).toHaveBeenCalledWith(personalInfo.email);
  });

  it('keeps the bot checkbox hidden from people and passes it on when ticked', async () => {
    fetch.mockImplementation(() => reply({ success: true }));
    const trap = document.querySelector('input[name="botcheck"]');
    expect(trap.className).toBe('hidden');
    expect(trap.tabIndex).toBe(-1);
    fillIn();
    fireEvent.click(trap);
    send();
    await screen.findByRole('status');
    expect(fetch.mock.calls[0][1].body.get('botcheck')).toBe('on');
  });
});
