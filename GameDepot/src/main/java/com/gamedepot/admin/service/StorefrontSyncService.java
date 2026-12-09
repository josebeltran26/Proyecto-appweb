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

    public void eliminarVideojuego(Long videojuegoId) {
        Integer ordenesAdmin = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM gamedepot.item_orden io INNER JOIN gamedepot.variantes_videojuego vv ON io.variante_id = vv.id WHERE vv.videojuego_id = ?",
                Integer.class, videojuegoId);
        Integer ordenesStore = jdbcTemplate.queryForObject(
                "SELECT COUNT(*) FROM game_depot.item_orden WHERE videojuego_id = ?",
                Integer.class, videojuegoId);

        if ((ordenesAdmin != null && ordenesAdmin > 0) || (ordenesStore != null && ordenesStore > 0)) {
            throw new IllegalStateException("No se puede eliminar porque tiene órdenes registradas; usa Pausar/Desactivar.");
        }

        jdbcTemplate.update("DELETE FROM game_depot.item_carrito WHERE videojuego_id = ?", videojuegoId);
        jdbcTemplate.update("DELETE FROM game_depot.imagen_producto WHERE videojuego_id = ?", videojuegoId);
        jdbcTemplate.update("DELETE FROM game_depot.videojuego WHERE id = ?", videojuegoId);

        jdbcTemplate.update("DELETE FROM gamedepot.item_carrito WHERE variante_id IN (SELECT id FROM gamedepot.variantes_videojuego WHERE videojuego_id = ?)", videojuegoId);
        jdbcTemplate.update("DELETE FROM gamedepot.keys_licencia WHERE variante_id IN (SELECT id FROM gamedepot.variantes_videojuego WHERE videojuego_id = ?)", videojuegoId);
        jdbcTemplate.update("DELETE FROM gamedepot.movimiento_inventario WHERE variante_id IN (SELECT id FROM gamedepot.variantes_videojuego WHERE videojuego_id = ?)", videojuegoId);
        jdbcTemplate.update("DELETE FROM gamedepot.variantes_videojuego WHERE videojuego_id = ?", videojuegoId);
        jdbcTemplate.update("DELETE FROM gamedepot.videojuego_categoria WHERE videojuego_id = ?", videojuegoId);
        jdbcTemplate.update("DELETE FROM gamedepot.imagen_videojuego WHERE videojuego_id = ?", videojuegoId);
        jdbcTemplate.update("DELETE FROM gamedepot.videojuegos WHERE id = ?", videojuegoId);
    }
}