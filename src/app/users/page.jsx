import React from 'react';

const UsersPage = async () => {

    const res = await fetch("http://localhost:8000/users");
    const users = await res.json();

    // console.log(users);

    return (
        <div className='container mx-auto'>
            <h2>Users: {users.length} </h2>

            <div className='grid grid-cols-2 gap-10'>
                {
                    users.map(user => <div key={user.id} className='border rounded-2xl'>
                        <h2>Name: {user.name}</h2>
                        <h2>Name: {user.email}</h2>
                    </div>)
                }
            </div>
        </div>
    );
};

export default UsersPage;