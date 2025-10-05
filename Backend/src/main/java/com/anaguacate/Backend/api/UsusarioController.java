package com.anaguacate.Backend.api;

// api/UsuarioController.java
@RestController
@RequestMapping("/usuarios")
public class UsuarioController {
    private final RegistroUsuarioService registroUsuarioService;

    public UsuarioController(RegistroUsuarioService registroUsuarioService) {
        this.registroUsuarioService = registroUsuarioService;
    }

    @PostMapping
    public ResponseEntity<String> registrar(@RequestBody UsuarioDto dto) {
        registroUsuarioService.registrar(dto.getEmail(), dto.getNombre());
        return ResponseEntity.ok("Usuario registrado");
    }
}