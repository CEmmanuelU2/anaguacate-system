package com.anaguacate.Backend.application.port;

public class UsuarioRepository {
}
// application/port/UsuarioRepository.java
public interface UsuarioRepository {
    void guardar(Usuario usuario);
    Usuario buscarPorEmail(String email);
}