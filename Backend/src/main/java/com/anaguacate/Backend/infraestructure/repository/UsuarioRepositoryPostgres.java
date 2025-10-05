package com.anaguacate.Backend.infraestructure.repository;

// infrastructure/repository/UsuarioRepositoryPostgres.java
@Repository
public class UsuarioRepositoryPostgres implements UsuarioRepository {
    private final JdbcTemplate jdbcTemplate;

    public UsuarioRepositoryPostgres(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    @Override
    public void guardar(Usuario usuario) {
        jdbcTemplate.update("INSERT INTO usuarios (email, nombre) VALUES (?, ?)",
                usuario.getEmail(), usuario.getNombre());
    }

    @Override
    public Usuario buscarPorEmail(String email) {
        return jdbcTemplate.queryForObject(
                "SELECT id, email, nombre FROM usuarios WHERE email = ?",
                (rs, rowNum) -> new Usuario(rs.getLong("id"), rs.getString("email"), rs.getString("nombre")),
                email
        );
    }
}
