package com.gamedepot.admin.service;

import org.springframework.jdbc.core.JdbcTemplate;
import org.springframework.stereotype.Service;

@Service
public class StorefrontSyncService {

    private final JdbcTemplate jdbcTemplate;

    public StorefrontSyncService(JdbcTemplate jdbcTemplate) {
        this.jdbcTemplate = jdbcTemplate;
    }

    public void syncAll() {
        try {
            jdbcTemplate.execute("""
                INSERT INTO game_depot.categoria (id, nombre, descripcion)
                SELECT id, nombre, descripcion FROM gamedepot.categorias
                ON DUPLICATE KEY UPDATE nombre = VALUES(nombre), descripcion = VALUES(descripcion)
                """);

            jdbcTemplate.execute("""
                INSERT INTO game_depot.videojuego (id, nombre, categoria_id, descripcion, desarrollador, clasificacion_edad, precio, stock, activo)
                SELECT v.id,
                       v.nombre,
                       COALESCE((SELECT vc.categoria_id FROM gamedepot.videojuego_categoria vc WHERE vc.videojuego_id = v.id LIMIT 1),
                                (SELECT id FROM game_depot.categoria LIMIT 1)),
                       v.descripcion,
                       v.desarrollador,
                       v.clasificacion_edad,
                       COALESCE((SELECT MIN(vv.precio) FROM gamedepot.variantes_videojuego vv WHERE vv.videojuego_id = v.id AND vv.activo = b'1'), 0.00),
                       COALESCE((SELECT SUM(vv.stock) FROM gamedepot.variantes_videojuego vv WHERE vv.videojuego_id = v.id AND vv.activo = b'1'), 0),
                       v.activo
                FROM gamedepot.videojuegos v
                ON DUPLICATE KEY UPDATE
                  nombre = VALUES(nombre),
                  categoria_id = VALUES(categoria_id),
                  descripcion = VALUES(descripcion),
                  desarrollador = VALUES(desarrollador),
                  clasificacion_edad = VALUES(clasificacion_edad),
                  precio = VALUES(precio),
                  stock = VALUES(stock),
                  activo = VALUES(activo)
                """);

            jdbcTemplate.execute("DELETE FROM game_depot.imagen_producto");
            jdbcTemplate.execute("""
                INSERT INTO game_depot.imagen_producto (url, videojuego_id)
                SELECT url, videojuego_id FROM gamedepot.imagen_videojuego
                """);
        } catch (Exception ignored) {
            // Evita interrumpir el flujo admin si game_depot aún no ha sido inicializada
        }
    }
}
