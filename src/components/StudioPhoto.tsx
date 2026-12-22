import studioRoom from '../assets/studio-room.jpg'
import texts from '../data/texts.json'

export default function StudioPhoto() {
    return (
        <img
            src={studioRoom}
            alt={texts.about.photoAlt}
            width={1581}
            height={995}
            className="h-auto min-h-full w-full object-cover object-[56%_50%]"
        />
    )
}
