export function handleUniqueErrors(error){
    return error.errors.map(err =>{
        const field = err.path.split('.')[1].replace('_UNIQUE', '')
        const map = {
            email: 'Email is already registred!',
            tel: 'Telephone number is already registred!'
        }

        return map[field] || 'Duplicate field';
    });
}