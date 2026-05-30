import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { contactSchema, type ContactFormData } from '../schemas';

// Demonstrates: RHF + Zod in a multi-field form with success state
export function ContactPage() {
  const [submitted, setSubmitted] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactFormData>({ resolver: zodResolver(contactSchema) });

  const onSubmit = async (data: ContactFormData) => {
    console.log('Contact form submitted:', data);
    await new Promise((r) => setTimeout(r, 600));
    setSubmitted(true);
    reset();
  };

  if (submitted) {
    return (
      <div className="text-center py-16 space-y-4" data-testid="success-message">
        <div className="text-5xl">✓</div>
        <h2 className="text-2xl font-bold text-green-700">Message Sent!</h2>
        <p className="text-gray-500">Thanks for reaching out.</p>
        <button
          onClick={() => setSubmitted(false)}
          className="bg-indigo-600 text-white px-5 py-2 rounded-lg hover:bg-indigo-700"
        >
          Send another
        </button>
      </div>
    );
  }

  const field = (
    name: keyof ContactFormData,
    label: string,
    type: string = 'text',
    rows?: number
  ) => (
    <div>
      <label className="block text-sm font-medium text-gray-700 mb-1">{label}</label>
      {rows ? (
        <textarea
          {...register(name)}
          rows={rows}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          data-testid={`contact-${name}`}
        />
      ) : (
        <input
          {...register(name)}
          type={type}
          className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
          data-testid={`contact-${name}`}
        />
      )}
      {errors[name] && (
        <p className="text-red-500 text-xs mt-1">{errors[name]?.message}</p>
      )}
    </div>
  );

  return (
    <div className="max-w-md mx-auto space-y-6">
      <div>
        <h2 className="text-2xl font-bold text-gray-900">Contact</h2>
        <p className="text-gray-500 text-sm mt-1">
          Multi-field form with <strong>React Hook Form</strong> + <strong>Zod</strong>
        </p>
      </div>

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="bg-white border border-gray-200 rounded-lg p-6 space-y-4"
        data-testid="contact-form"
      >
        {field('name', 'Name')}
        {field('email', 'Email', 'email')}
        {field('subject', 'Subject')}
        {field('message', 'Message', 'text', 4)}

        <button
          type="submit"
          disabled={isSubmitting}
          className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 disabled:opacity-50 transition-colors"
          data-testid="submit-contact"
        >
          {isSubmitting ? 'Sending...' : 'Send Message'}
        </button>
      </form>
    </div>
  );
}
