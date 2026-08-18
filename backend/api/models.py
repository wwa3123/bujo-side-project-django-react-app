# Create your models here.
from django.db import models
from django.contrib.auth.models import User
from django.db.models.signals import post_save
from django.dispatch import receiver


# ==========================================
# 1. CUSTOMIZABLE CONFIGURATION MODELS
# ==========================================

class EntryType(models.Model):
    """
    Custom entry types per user (e.g., Task, Event, Note, Idea).
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='entry_types', null=True, blank=True)
    name = models.CharField(max_length=50)       # e.g., "Task", "Event", "Idea"
    symbol = models.CharField(max_length=10)     # e.g., "•", "O", "-"
    is_default = models.BooleanField(default=False)

    class Meta:
        unique_together = ('user', 'name')

    def __str__(self):
        return f"{self.name} ({self.symbol})"


class TaskStatus(models.Model):
    """
    Custom status lifecycle states (e.g., Open, In Progress, Completed, Migrated).
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='task_statuses', null=True, blank=True)
    name = models.CharField(max_length=50)       # e.g., "In Progress", "Migrated"
    symbol = models.CharField(max_length=10)     # e.g., "/", ">", "<"
    is_completed = models.BooleanField(default=False, help_text="Treat entry as resolved.")
    is_default = models.BooleanField(default=False)

    class Meta:
        verbose_name_plural = "Task statuses"
        unique_together = ('user', 'name')

    def __str__(self):
        return f"{self.name} ({self.symbol})"


class CollectionType(models.Model):
    """
    Custom collection categories per user (e.g., Daily Log, Project, Tracker).
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='collection_types', null=True, blank=True)
    name = models.CharField(max_length=50)       
    is_default = models.BooleanField(default=False)

    class Meta:
        unique_together = ('user', 'name')

    def __str__(self):
        return self.name


# ==========================================
# 2. CORE DATA MODELS
# ==========================================

class Collection(models.Model):
    """
    Groups entries by a specific log type or custom project.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='collections')
    title = models.CharField(max_length=150)
    description = models.TextField(blank=True, null=True)
    
    collection_type = models.ForeignKey(
        CollectionType, 
        on_delete=models.PROTECT, 
        related_name='collections'
    )
    
    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['-updated_at']

    def __str__(self):
        return f"{self.title} ({self.user.username})"


class Entry(models.Model):
    """
    The core rapid logging item. 
    Can be a task, note, event, or custom type based on EntryType.
    """
    user = models.ForeignKey(User, on_delete=models.CASCADE, related_name='entries')
    collection = models.ForeignKey(Collection, on_delete=models.CASCADE, related_name='entries')
    content = models.CharField(max_length=255)

    # Dynamic relationships to support user customization
    entry_type = models.ForeignKey(EntryType, on_delete=models.PROTECT, related_name='entries')
    status = models.ForeignKey(TaskStatus, on_delete=models.PROTECT, related_name='entries', null=True, blank=True)

    is_signifier = models.BooleanField(default=False, help_text="Priority/Star (*)")
    entry_date = models.DateField(null=True, blank=True)

    created_at = models.DateTimeField(auto_now_add=True)
    updated_at = models.DateTimeField(auto_now=True)

    class Meta:
        ordering = ['entry_date', 'created_at']
        verbose_name_plural = "Entries"

    def __str__(self):
        return f"[{self.entry_type.symbol}] {self.content}"


# ==========================================
# 3. SIGNALS
# ==========================================

@receiver(post_save, sender=User)
def create_default_bujo_keys(sender, instance, created, **kwargs):
    """
    Automatically populates the foundational Bullet Journal keys and types 
    whenever a new user account is created.
    """
    if created:
        # 1. Default Entry Types
        EntryType.objects.bulk_create([
            EntryType(user=instance, name="Task", symbol="•", is_default=True),
            EntryType(user=instance, name="Event", symbol="O", is_default=True),
            EntryType(user=instance, name="Note", symbol="-", is_default=True),
            EntryType(user=instance, name="Inspiration", symbol="!", is_default=False),
        ])

        # 2. Default Task Statuses
        TaskStatus.objects.bulk_create([
            TaskStatus(user=instance, name="Open", symbol="•", is_default=True),
            TaskStatus(user=instance, name="In Progress", symbol="/", is_default=False),
            TaskStatus(user=instance, name="Completed", symbol="X", is_completed=True, is_default=True),
            TaskStatus(user=instance, name="Migrated Future", symbol=">", is_default=False),
            TaskStatus(user=instance, name="Migrated Collection", symbol="<", is_default=False),
            TaskStatus(user=instance, name="Cancelled", symbol="—", is_completed=True, is_default=False),
        ])

        # 3. Default Collection Types
        CollectionType.objects.bulk_create([
            CollectionType(user=instance, name="Daily Log", is_default=True),
            CollectionType(user=instance, name="Monthly Log", is_default=True),
            CollectionType(user=instance, name="Future Log", is_default=True),
            CollectionType(user=instance, name="Custom", is_default=True),
        ])