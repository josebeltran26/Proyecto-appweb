package com.gamedepot.admin.config;

import com.gamedepot.admin.model.RolUsuario;
import com.gamedepot.admin.model.Usuario;
import com.gamedepot.admin.repository.UsuarioRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UsuarioRepository usuarioRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UsuarioRepository usuarioRepository, PasswordEncoder passwordEncoder) {
        this.usuarioRepository = usuarioRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        usuarioRepository.findByEmail("admin@gamedepot.com").orElseGet(() -> {
            Usuario nuevoAdmin = new Usuario(
                    null,
                    "Administrador GameDepot",
                    "admin@gamedepot.com",
                    passwordEncoder.encode("admin123"),
                    "6621234567",
                    RolUsuario.ADMIN,
                    LocalDateTime.now()
            );
            return usuarioRepository.save(nuevoAdmin);
        });
    }
}
