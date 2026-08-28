import { getSession } from '@/lib/getSession'
import react from 'react'
import EmbendClient from '../components/EmbendClient'

async function page() {
    const session=await getSession()
    return(
        <>
            <EmbendClient ownerId={session?.user?.id!} />
        </>
    )
}

export default page