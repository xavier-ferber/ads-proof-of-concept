package com.demo.config;

import com.demo.meetingroom.MeetingRoom;
import com.demo.meetingroom.MeetingRoomRepository;
import com.demo.user.AppUser;
import com.demo.user.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

@Component
public class DataInitializer implements CommandLineRunner {

    private final UserRepository userRepository;
    private final MeetingRoomRepository meetingRoomRepository;
    private final PasswordEncoder passwordEncoder;

    public DataInitializer(UserRepository userRepository,
                           MeetingRoomRepository meetingRoomRepository,
                           PasswordEncoder passwordEncoder) {
        this.userRepository = userRepository;
        this.meetingRoomRepository = meetingRoomRepository;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(String... args) {
        seedUsers();
        seedRooms();
    }

    private void seedUsers() {
        if (userRepository.count() > 0) return;

        createUser("alice", "password", "Alice Martin");
        createUser("bob", "password", "Bob Dupont");
        createUser("admin", "admin123", "Admin");
    }

    private void createUser(String username, String password, String displayName) {
        AppUser user = new AppUser();
        user.setUsername(username);
        user.setPassword(passwordEncoder.encode(password));
        user.setDisplayName(displayName);
        userRepository.save(user);
    }

    private void seedRooms() {
        if (meetingRoomRepository.count() > 0) return;

        createRoom("Salle Eiffel", 8);
        createRoom("Salle Louvre", 12);
        createRoom("Salle Versailles", 20);
        createRoom("Salle Montmartre", 4);
    }

    private void createRoom(String name, int capacity) {
        MeetingRoom room = new MeetingRoom();
        room.setName(name);
        room.setCapacity(capacity);
        meetingRoomRepository.save(room);
    }
}
