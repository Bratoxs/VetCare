import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";

interface UserAvatarProps {
  name: string;
  role?: string;
  imageUrl?: string;
}

export function UserAvatar({ name, role, imageUrl }: UserAvatarProps) {
  const initials = name
    .split(" ")
    .map((n) => n[0])
    .join("")
    .toUpperCase()
    .slice(0, 2);

  return (
    <div className="flex items-center gap-3">
      <div className="hidden text-right sm:block">
        <p className="text-sm font-medium leading-none">{name}</p>
        {role && (
          <p className="mt-1 text-xs text-muted-foreground">{role}</p>
        )}
      </div>

      <Avatar className="size-9 border border-border">
        <AvatarImage src={imageUrl} alt={name} />
        <AvatarFallback className="bg-primary/15 text-xs font-semibold text-primary">
          {initials}
        </AvatarFallback>
      </Avatar>
    </div>
  );
}