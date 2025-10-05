package com.anaguacate.Backend.domain.model;

// domain/model/Usuario.java
public class Usuario {
    private Long id;
    private String email;
    private String nombre;

    public Usuario(Long id, String email, String nombre) {
        this.id = id;
        this.email = email;
        this.nombre = nombre;
    }
    // getters
}