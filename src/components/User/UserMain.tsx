import ContentInitial from "./Sections/ContentInitial"
import GoogleLoginButton from "./Sections/UserCads"

export default function UserMain() {
    return (
        <main className='flex flex-col items-center'>
            <ContentInitial />
            <GoogleLoginButton />
        </main>
    )
}
