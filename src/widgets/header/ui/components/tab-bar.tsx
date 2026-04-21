import { Button } from "@/shared/shadcn/ui"
import { Icon } from "@/shared/ui"

type Props = {
    favoritesCount: number
    libraryCount: number
}

export function TabBar({ favoritesCount, libraryCount }: Props) {
    return (
        <div className="flex items-center gap-5">
            <Button variant="secondary" size="icon-tab">
                <Icon name="heart" size={24} />
                {favoritesCount > 0 && (
                    <span className="pr-1.5 text-base font-normal">
                        {favoritesCount}
                    </span>
                )}
            </Button>
            <Button variant="secondary" size="icon-tab">
                <Icon name="library" size={24} />
                {libraryCount > 0 && (
                    <span className="pr-1.5 text-base font-normal">
                        {libraryCount}
                    </span>
                )}
            </Button>
            <Button variant="secondary" size="icon-tab">
                <Icon name="profile" size={24} />
            </Button>
            <Button variant="secondary" size="icon-tab">
                <Icon name="more" size={24} />
            </Button>
        </div>
    )
}
