export default function EmailAddress({ address }: { address: string }) {
  const domainStart = address.lastIndexOf("@");

  return (
    <>
      <span className="email-address-part">{address.slice(0, domainStart)}</span>
      <wbr />
      <span className="email-address-part">{address.slice(domainStart)}</span>
    </>
  );
}
