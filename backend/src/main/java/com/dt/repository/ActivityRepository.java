package com.dt.repository;

import com.dt.entity.Activity;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;
import java.util.List;

@Repository
public interface ActivityRepository extends JpaRepository<Activity, String> {
    List<Activity> findByMode(String mode);
    List<Activity> findByTimeFilter(String timeFilter);
    List<Activity> findByLocationContainingIgnoreCase(String location);
}
