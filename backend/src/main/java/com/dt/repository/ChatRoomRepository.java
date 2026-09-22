package com.dt.repository;

import com.dt.entity.ChatRoom;
import com.dt.entity.User;
import com.dt.entity.Activity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;
import java.util.Optional;

@Repository
public interface ChatRoomRepository extends JpaRepository<ChatRoom, String> {
    List<ChatRoom> findByParticipantsContaining(User user);
    Optional<ChatRoom> findByPinnedActivity(Activity activity);
}
