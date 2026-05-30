import UserList from "@/components/UserList";
import { Spinner } from "@heroui/react";
import { Suspense } from "react";


const getUsers = async () => {
    const res = await fetch("http://localhost:8000/users");
    return res.json()
}

const User2Page = () => {

    const usersPromise = getUsers();
    // console.log(usersPromise);

    return (
        <div>
            <h2>User2 with suspense</h2>
            <Suspense fallback={<div className="flex items-center gap-4"><Spinner /></div>}>
                <UserList usersPromise={usersPromise}></UserList>
            </Suspense>
        </div>
    );
};

export default User2Page;