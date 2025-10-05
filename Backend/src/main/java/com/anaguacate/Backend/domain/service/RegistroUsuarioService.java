package com.anaguacate.Backend.domain.service;

// domain/service/RegistroUsuarioService.java
public class RegistroUsuarioService {
    private final UsuarioRepository usuarioRepository;

    public RegistroUsuarioService(UsuarioRepository usuarioRepository) {
        this.usuarioRepository = usuarioRepository;
    }

    public void registrar(String email, String nombre) {
        Usuario usuario = new Usuario(null, email, nombre);
        usuarioRepository.guardar(usuario);
    }
}