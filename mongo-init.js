db.createUser({
    user:'user',
    pwd:'userpassword',
    roles: [
        {
            role:'readWrite',
            db:'docker-nodejs'
        }
    ]
})