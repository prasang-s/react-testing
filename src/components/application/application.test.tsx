import { render, screen } from '@testing-library/react';
import Application from './Application';

describe('Application', () => {
  test('renders correctly', () => {
    render(<Application />);

    // headings
    const pageHeading = screen.getByRole('heading', {
      // name: "Job Application Form",
      level: 1, // only for heading (range: 1 to 6)
    });
    expect(pageHeading).toBeInTheDocument();

    const sectionHeading = screen.getByRole('heading', {
      // name: "Section 1",
      level: 2,
    });
    expect(sectionHeading).toBeInTheDocument();

    // paragraph element
    const paragraphEl = screen.getByText('All fields are mandatory');
    expect(paragraphEl).toBeInTheDocument();

    const paragraphEl2 = screen.getByText(/fields are mandatory/i);
    expect(paragraphEl2).toBeInTheDocument();

    const paragraphEl3 = screen.getByText((content, el) => {
      return content.toLowerCase().includes('fields are mandatory');
    });
    expect(paragraphEl3).toBeInTheDocument();

    // close element
    const closeEl = screen.getByTitle('close');
    expect(closeEl).toBeInTheDocument();

    // image
    const imageElement = screen.getByAltText('a person with a laptop');
    expect(imageElement).toBeInTheDocument();

    const customEl = screen.getByTestId('custom-element');
    expect(customEl).toBeInTheDocument();

    // name input element
    const nameElement = screen.getByRole('textbox', {
      name: 'Name', // label, text content of a button or value of aria-label attr
    });
    expect(nameElement).toBeInTheDocument();

    const nameElement2 = screen.getByLabelText('Name', {
      selector: 'input', // in case 2 elements has same label
    });
    expect(nameElement2).toBeInTheDocument();

    const nameElement3 = screen.getByPlaceholderText('Fullname');
    expect(nameElement3).toBeInTheDocument();

    const nameElement4 = screen.getByDisplayValue('Prasang');
    expect(nameElement4).toBeInTheDocument();

    // bio input element
    const bioElement = screen.getByRole('textbox', { name: 'Bio' });
    expect(bioElement).toBeInTheDocument();

    // job location element
    const jobLocationElement = screen.getByRole('combobox');
    expect(jobLocationElement).toBeInTheDocument();

    // terms element
    const termsElement = screen.getByRole('checkbox');
    expect(termsElement).toBeInTheDocument();

    const termsElement2 = screen.getByLabelText(
      'I agree to the terms and conditions',
    );
    expect(termsElement2).toBeInTheDocument();

    // submit button
    const submitButtonElement = screen.getByRole('button');
    expect(submitButtonElement).toBeInTheDocument();
  });
});
