module.exports = {
    apps: [{
        name: 'tikmool',
        script: 'build/index.js',
        instances: 1,
        exec_mode: 'fork',
        watch: false,
        env: {
            NODE_ENV: 'production',
            PORT: 443,
            ORIGIN: 'https://tikmool.com',
            HOST: '0.0.0.0',
            PROTOCOL: 'https',
            SSL_CRT_FILE: '/home/admin/web/tikmool.com/certs/tikmool_com.crt',
            SSL_KEY_FILE: '/home/admin/web/tikmool.com/certs/tikmool_com.key',
            SSL_CA_FILE: '/home/admin/web/tikmool.com/certs/tikmool_com.ca-bundle'
        },
        env_production: {
            NODE_ENV: 'production'
        }
    }]
}