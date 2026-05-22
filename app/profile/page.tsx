import avatarImage from "../home/assets/avatar.png";
import { ProfileForm } from "./profile-form";

export default function ProfilePage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#131315] px-6 py-12 text-[#e4e2e4]">
      <ProfileForm initialAvatar={avatarImage.src} />
    </main>
  );
}
