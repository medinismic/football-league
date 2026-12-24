function pick(body, fields) {
    const result = {};
    for (const field of fields) {
        if (body && body[field] !== undefined) {
            result[field] = body[field];
        }
    }
        return result;
}
function handleError(res, error) {
    if (error.name === 'SequelizeUniqueConstraintError') {
    return res.status(409).json({ message: 'Zapis s tim podacima već postoji.' });
    }
    if (error.name === 'SequelizeValidationError') {
    return res.status(400).json({ message: error.errors.map((e) => e.message).join(', ') });
    }
    if (error.name === 'SequelizeForeignKeyConstraintError') {
    return res.status(400).json({ message: 'Odabrani tim ne postoji.' });
    }
    console.error(error);
    return res.status(500).json({ message: 'Greška na serveru.' });
}

module.exports = { pick, handleError };