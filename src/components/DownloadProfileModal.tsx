import { useEffect, useRef, useState, type FormEvent } from 'react';
import { X, Download, ArrowRight } from 'lucide-react';
import { isValidPhone, whatsappUrl } from '../lib/contact';

export function DownloadProfileModal({ onClose }: { onClose: () => void }) {
  const dialog = useRef<HTMLDialogElement>(null);
  const [form, setForm] = useState({
    name: '',
    company: '',
    phone: '',
    email: '',
  });
  const [error, setError] = useState('');
  const [prepared, setPrepared] = useState(false);

  useEffect(() => {
    const element = dialog.current;
    const opener = document.activeElement as HTMLElement | null;
    const overflow = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = 'hidden';
    return () => {
      element?.close();
      document.body.style.overflow = overflow;
      opener?.focus({ preventScroll: true });
    };
  }, []);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.name.trim() || !isValidPhone(form.phone.trim())) {
      setError('Enter your name and a valid phone number.');
      return;
    }
    const message = `Hello Royale Display, I would like to request your company catalogue.\nName: ${form.name.trim()}\nCompany: ${form.company.trim() || 'Not provided'}\nPhone: ${form.phone.trim()}\nEmail: ${form.email.trim()}`;
    window.open(whatsappUrl(message), '_blank', 'noopener,noreferrer');
    setError('');
    setPrepared(true);
  }

  const fields = [
    {
      name: 'name',
      label: 'Full Name',
      type: 'text',
      required: true,
      autoComplete: 'name',
    },
    {
      name: 'company',
      label: 'Company / Architectural Studio',
      type: 'text',
      required: false,
      autoComplete: 'organization',
    },
    {
      name: 'phone',
      label: 'Phone / WhatsApp',
      type: 'tel',
      required: true,
      autoComplete: 'tel',
    },
    {
      name: 'email',
      label: 'Email Address',
      type: 'email',
      required: true,
      autoComplete: 'email',
    },
  ] as const;

  return (
    <dialog
      ref={dialog}
      aria-labelledby="profile-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-auto max-h-[90vh] w-[calc(100%-2rem)] max-w-lg overflow-y-auto bg-[#181818] text-[#F2EFE9] border border-white/15 shadow-2xl p-6 sm:p-8 backdrop:bg-black/85"
    >
      <button
        type="button"
        onClick={onClose}
        aria-label="Close dialog"
        className="absolute top-5 right-5 p-1.5 text-white/70 hover:text-white"
      >
        <X size={20} />
      </button>
      <div className="text-[10px] font-mono uppercase tracking-widest text-[#A65439] mb-2 font-bold">
        Royale Display · Documentation
      </div>
      <h2
        id="profile-title"
        className="font-editorial text-2xl font-bold text-white mb-2"
      >
        Request Company Catalogue
      </h2>
      <p className="text-xs text-[#C9C7C2] mb-6 leading-relaxed">
        Request the full catalogue from our team through WhatsApp, or download
        the available company summary as a text file.
      </p>
      <form onSubmit={submit} className="space-y-4">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={`profile-${field.name}`}
              className="block text-[11px] font-mono uppercase tracking-wider text-[#D6CABB] mb-1.5"
            >
              {field.label}
              {field.required ? ' *' : ''}
            </label>
            <input
              id={`profile-${field.name}`}
              type={field.type}
              required={field.required}
              autoComplete={field.autoComplete}
              maxLength={180}
              value={form[field.name]}
              onChange={(event) =>
                setForm((current) => ({
                  ...current,
                  [field.name]: event.target.value,
                }))
              }
              className="w-full px-3.5 py-2.5 bg-[#222] border border-white/20 text-white text-xs focus:border-[#A65439] focus:outline-hidden"
            />
          </div>
        ))}
        {error && (
          <p role="alert" className="text-xs text-red-300">
            {error}
          </p>
        )}
        <button
          type="submit"
          className="w-full py-3.5 bg-[#A65439] text-white text-xs uppercase tracking-widest font-semibold hover:bg-white hover:text-[#181818] transition-colors flex items-center justify-center gap-2 cursor-pointer"
        >
          Request via WhatsApp <ArrowRight size={16} />
        </button>
        {prepared && (
          <p role="status" className="text-xs text-[#C9C7C2]">
            Send the prepared message in WhatsApp to complete your request.
          </p>
        )}
        <p className="text-xs text-[#C9C7C2]">
          Your details will be included in the message only when you continue to
          WhatsApp.
        </p>
      </form>
      <a
        href="/royale-display-company-summary.txt"
        download
        className="mt-5 w-full py-3.5 border border-white/20 text-white text-xs uppercase tracking-widest font-semibold flex items-center justify-center gap-2 hover:bg-white/10"
      >
        Download text summary <Download size={16} />
      </a>
    </dialog>
  );
}
