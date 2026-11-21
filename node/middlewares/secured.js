
function secured(req, res, next) {
    if (req.session.id_usuario) {
        return next();
    }

    res.redirect('/admin/login');
}

module.exports = secured;
