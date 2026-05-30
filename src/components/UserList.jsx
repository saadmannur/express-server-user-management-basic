import React, { use } from 'react';

const UserList = ({ usersPromise }) => {

    const users = use(usersPromise);
    // console.log(users);

    return (
        <div>
            <h2>Users in suspense : {users.length}</h2>

            <div className='grid grid-cols-2 gap-10'>
                {
                    users.map(user => <div key={user.id} className='border rounded-2xl p-5 mx-auto'>
                        <h2>Name: {user.name}</h2>
                        <h2>Name: {user.email}</h2>
                    </div>)
                }
            </div>
        </div>
    );
};

export default UserList;