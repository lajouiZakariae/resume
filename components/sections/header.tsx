import { removeProtocol, type Language, type ResumeData } from "@/lib";
import { GithubIcon } from "../icons/github";
import { EmailIcon } from "../icons/email";
import { PhoneIcon } from "../icons/phone";

export default function Header({ data }: { data: ResumeData; language: Language }) {
  const { name, role, information } = data;

  const contacts = [
    {
      label: information.email,
      href: `mailto:${information.email}`,
      icon: <EmailIcon />,
    },
    {
      label: information.phone,
      href: `tel:${information.phone.replace(/[^\d+]/g, "")}`,
      icon: <PhoneIcon />,
    },
    {
      label: information.location,
      icon: (
        <svg viewBox="0 0 16 16" aria-hidden="true" className="size-4 shrink-0">
          <path
            fill="currentColor"
            d="M8 1c2.4 0 4 1.572 4 3.929c0 2.058-1.83 4.117-3.36 6.176A26 26 0 0 0 8 12c-.418-.616-.89-1.232-1.361-1.849C5.309 8.411 4 6.67 4 4.93C4 2.572 5.6 1 8 1m0 1.964c-.53 0-1.039.208-1.414.576A1.95 1.95 0 0 0 6 4.929c0 .52.21 1.02.586 1.388c.375.369.884.576 1.414.576s1.039-.207 1.414-.576a1.94 1.94 0 0 0 0-2.776A2.02 2.02 0 0 0 8 2.964"
          />
          <path
            fill="currentColor"
            d="M10.361 10.485C11.354 10.94 12 11.672 12 12.5c0 1.38-1.79 2.5-4 2.5s-4-1.12-4-2.5c0-.828.645-1.56 1.638-2.015l.267.354c.454.593.886 1.16 1.268 1.723a1 1 0 0 0 1.654 0a39 39 0 0 1 1.268-1.723z"
          />
        </svg>
      ),
    },
    {
      label: information.linkedIn.username,
      href: information.linkedIn.link,
      icon: (
        <svg
          xmlns="http://www.w3.org/2000/svg"
          className="size-4"
          viewBox="0 0 24 24"
        >
          <path
            fill="currentColor"
            fillRule="evenodd"
            d="M1 2.838A1.84 1.84 0 0 1 2.838 1H21.16A1.837 1.837 0 0 1 23 2.838V21.16A1.84 1.84 0 0 1 21.161 23H2.838A1.84 1.84 0 0 1 1 21.161zm8.708 6.55h2.979v1.496c.43-.86 1.53-1.634 3.183-1.634c3.169 0 3.92 1.713 3.92 4.856v5.822h-3.207v-5.106c0-1.79-.43-2.8-1.522-2.8c-1.515 0-2.145 1.089-2.145 2.8v5.106H9.708zm-5.5 10.403h3.208V9.25H4.208zM7.875 5.812a2.063 2.063 0 1 1-4.125 0a2.063 2.063 0 0 1 4.125 0"
            clipRule="evenodd"
          ></path>
        </svg>
      ),
    },
    {
      label: information.github.username,
      href: information.github.link,
      icon: <GithubIcon />,
    },
    // {
    //   label: removeProtocol(information.website),
    //   href: information.website,
    //   icon: (
    //     <svg viewBox="0 0 24 24" aria-hidden="true" className="size-4 shrink-0">
    //       <path
    //         fill="currentColor"
    //         d="M16.36 14c.08-.66.14-1.32.14-2s-.06-1.34-.14-2h3.38c.16.64.26 1.31.26 2s-.1 1.36-.26 2m-5.15 5.56c.6-1.11 1.06-2.31 1.38-3.56h2.95a8.03 8.03 0 0 1-4.33 3.56M14.34 14H9.66c-.1-.66-.16-1.32-.16-2s.06-1.35.16-2h4.68c.09.65.16 1.32.16 2s-.07 1.34-.16 2M12 19.96c-.83-1.2-1.5-2.53-1.91-3.96h3.82c-.41 1.43-1.08 2.76-1.91 3.96M8 8H5.08A7.92 7.92 0 0 1 9.4 4.44C8.8 5.55 8.35 6.75 8 8m-2.92 8H8c.35 1.25.8 2.45 1.4 3.56A8 8 0 0 1 5.08 16m-.82-2C4.1 13.36 4 12.69 4 12s.1-1.36.26-2h3.38c-.08.66-.14 1.32-.14 2s.06 1.34.14 2M12 4.03c.83 1.2 1.5 2.54 1.91 3.97h-3.82c.41-1.43 1.08-2.77 1.91-3.97M18.92 8h-2.95a15.7 15.7 0 0 0-1.38-3.56c1.84.63 3.37 1.9 4.33 3.56M12 2C6.47 2 2 6.5 2 12a10 10 0 0 0 10 10a10 10 0 0 0 10-10A10 10 0 0 0 12 2"
    //       />
    //     </svg>
    //   ),
    // },
  ];

  return (
    <header className="resume-header">
      <h1 className="resume-header__name">{name}</h1>
      <div className="resume-header__title mb-2">{role}</div>
      <div className="resume-header__contact">
        {contacts.map(({ label, href, icon }, index) => (
          <>
            <span className="resume-header__contact-item">
              <span className="resume-header__contact-icon">{icon}</span>
              <a href={href}>
                <span
                  className="__cf_email__"
                  data-cfemail="cdaca1a8b5e3a0a2bfaaaca38da8a0aca4a1e3aea2a0"
                >
                  {label}
                </span>
              </a>
            </span>
            {contacts.length - 1 !== index ? (
              <span className="resume-header__contact-separator">|</span>
            ) : null}
          </>
        ))}
      </div>
    </header>
  );
}
