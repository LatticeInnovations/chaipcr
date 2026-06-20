class UpdatePika4eKitCyclesTo45 < ActiveRecord::Migration
  def up
    return unless ActiveRecord::Base.connection.table_exists?('stages')

    ActiveRecord::Base.connection.execute(<<-SQL)
      UPDATE stages s
      JOIN protocols p ON s.protocol_id = p.id
      JOIN experiment_definitions ed ON p.experiment_definition_id = ed.id
      SET s.num_cycles = 45
      WHERE ed.guid = 'pika_4e_kit'
        AND s.stage_type = 'cycling'
        AND s.num_cycles = 40
    SQL
  end

  def down
    return unless ActiveRecord::Base.connection.table_exists?('stages')

    ActiveRecord::Base.connection.execute(<<-SQL)
      UPDATE stages s
      JOIN protocols p ON s.protocol_id = p.id
      JOIN experiment_definitions ed ON p.experiment_definition_id = ed.id
      SET s.num_cycles = 40
      WHERE ed.guid = 'pika_4e_kit'
        AND s.stage_type = 'cycling'
        AND s.num_cycles = 45
    SQL
  end
end
