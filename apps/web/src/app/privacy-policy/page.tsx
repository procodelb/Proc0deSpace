export default function PrivacyPolicyPage() {
  return (
    <main className="p-8">
      <h1 className="text-2xl font-bold">Privacy Policy</h1>
      <ul className="mt-4 list-disc space-y-2 pl-6 text-slate-300">
        <li>No audio or video recording is performed by Proc0deSpace.</li>
        <li>Only event metadata is stored (presence and screen share timestamps).</li>
        <li>Admins cannot access private DM content by default.</li>
      </ul>
    </main>
  );
}
